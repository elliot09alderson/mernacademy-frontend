import React, { useState } from 'react';
import { useGetStudentsQuery, useUpdateStudentMutation, useDeleteStudentMutation, type EnquiryStatus } from '../../store/api/studentApi';
import { Search, Trash2, User } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';

const STATUS_OPTIONS: { value: EnquiryStatus; label: string }[] = [
  { value: 'pending', label: 'Pending' },
  { value: 'contacted', label: 'Contacted' },
  { value: 'not-interested', label: 'Not Interested' },
];

const Students: React.FC = () => {
  const [page, setPage] = useState(1);
  const [searchTerm, setSearchTerm] = useState('');
  const { toast } = useToast();

  const { data: studentsData, isLoading, error } = useGetStudentsQuery({ page, limit: 10 });

  const [updateStudent] = useUpdateStudentMutation();
  const [deleteStudent] = useDeleteStudentMutation();

  const handleStatusChange = async (studentId: string, status: EnquiryStatus) => {
    try {
      await updateStudent({ id: studentId, updates: { status } }).unwrap();
      toast({
        title: "Success!",
        description: "Enquiry status updated",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error?.data?.message || "Failed to update status",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async (studentId: string, studentName: string) => {
    if (window.confirm(`Are you sure you want to delete the enquiry from "${studentName}"? This action cannot be undone.`)) {
      try {
        await deleteStudent(studentId).unwrap();
        toast({
          title: "Success!",
          description: "Enquiry deleted successfully",
        });
      } catch (error: any) {
        toast({
          title: "Error",
          description: error?.data?.message || "Failed to delete enquiry",
          variant: "destructive",
        });
      }
    }
  };

  const filteredStudents = studentsData?.data?.filter(student =>
    student.userId?.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    student.userId?.email?.toLowerCase().includes(searchTerm.toLowerCase())
  ) || [];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 rounded-lg p-4">
        <p className="text-red-800">Failed to load enquiries. Please try again.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Enquiries</h1>
          <p className="text-muted-foreground">Track and follow up on course enquiries</p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-card rounded-lg shadow-sm border p-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground w-4 h-4" />
            <input
              type="text"
              placeholder="Search by name or email"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-background text-foreground border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
            />
          </div>
          <div className="text-sm text-muted-foreground">
            Total: <span className="font-bold text-primary ml-1">{studentsData?.pagination?.total || 0}</span> enquiries
          </div>
        </div>
      </div>

      {/* Enquiries Table */}
      <div className="bg-card rounded-lg shadow-sm border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="text-white">
              <tr>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Name</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Email</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Contact Number</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Referred Via</th>
                <th className="px-6 py-4 text-left text-xs font-medium uppercase tracking-wider">Delete</th>
              </tr>
            </thead>
            <tbody className="bg-card divide-y divide-border">
              {filteredStudents.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center text-muted-foreground">
                    <User className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p>No enquiries found</p>
                  </td>
                </tr>
              ) : (
                filteredStudents.map((student) => (
                  <tr key={student._id} className="hover:bg-primary/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center">
                        <div className="w-10 h-10 rounded-full flex items-center justify-center text-white font-semibold">
                          {student.userId?.name?.charAt(0) || 'S'}
                        </div>
                        <div className="ml-4 text-sm font-medium text-foreground">{student.userId?.name || 'N/A'}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {student.userId?.email || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground">
                      {student.userId?.phone || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Select
                        value={student.status || 'pending'}
                        onValueChange={(value) => handleStatusChange(student._id, value as EnquiryStatus)}
                      >
                        <SelectTrigger className="w-[150px] bg-background text-foreground">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {STATUS_OPTIONS.map((opt) => (
                            <SelectItem key={opt.value} value={opt.value}>{opt.label}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-muted-foreground capitalize">
                      {student.hereaboutus || 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <Button
                        size="sm"
                        variant="destructive"
                        className="text-white"
                        onClick={() => handleDelete(student._id, student.userId?.name || 'Unknown')}
                        title="Delete Enquiry"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        {studentsData?.pagination && studentsData.pagination.totalPages > 1 && (
          <div className="px-6 py-3 border-t border-border flex items-center justify-between">
            <div className="text-sm text-foreground">
              Showing {((page - 1) * 10) + 1} to {Math.min(page * 10, studentsData.pagination.total)} of {studentsData.pagination.total} results
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => setPage(page - 1)}
                disabled={page === 1}
                className="px-3 py-1 border border-border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary"
              >
                Previous
              </button>
              <span className="px-3 py-1 text-sm">
                Page {page} of {studentsData.pagination.totalPages}
              </span>
              <button
                onClick={() => setPage(page + 1)}
                disabled={page === studentsData.pagination.totalPages}
                className="px-3 py-1 border border-border rounded text-sm disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Students;
