import { useState } from 'react'
import { Wallet, Users, ArrowLeftRight, QrCode, Smartphone, Receipt, Plus } from 'lucide-react'
import { Button, StatCard, ChartCard, TransactionTable, QuickActionCard, Badge, Modal, LoadingSpinner } from '@/components/common'
import { formatCurrency } from '@/utils/format'

/**
 * ComponentPreviewPage
 * DEV-ONLY — not linked from the Sidebar. A visual sanity check for the
 * "Reusable UI Components" phase, showing every shared component with
 * real brand styling before the actual dashboards are built.
 * Safe to delete once Phases 4–6 are done.
 */
const sampleRows = [
  { id: 'TXN98451236', type: 'UPI Payment', merchant: 'Goyal Electronics', amount: 1250, status: 'Success', time: '10:30 AM' },
  { id: 'TXN98451235', type: 'BBPS', merchant: 'Patel Medical Store', amount: 2440, status: 'Success', time: '10:29 AM' },
  { id: 'TXN98451234', type: 'AEPS Cash Withdrawal', merchant: 'Sharma General Store', amount: 10000, status: 'Failed', time: '10:28 AM' },
  { id: 'TXN98451233', type: 'DMT', merchant: 'Kirana Store', amount: 5000, status: 'Pending', time: '10:26 AM' },
]

const columns = [
  { key: 'id', header: 'ID' },
  { key: 'type', header: 'Type' },
  { key: 'merchant', header: 'Merchant' },
  { key: 'amount', header: 'Amount', render: (row) => formatCurrency(row.amount) },
  { key: 'status', header: 'Status', type: 'status' },
  { key: 'time', header: 'Time' },
]

function ComponentPreviewPage() {
  const [modalOpen, setModalOpen] = useState(false)

  return (
    <div className="p-8 space-y-8 max-w-6xl mx-auto">
      <div>
        <h1 className="text-xl font-semibold text-text-primary">Component Library Preview</h1>
        <p className="text-text-secondary text-sm mt-1">Dev-only page — remove once dashboards are built.</p>
      </div>

      <section className="grid grid-cols-1 sm:grid-cols-3 gap-5">
        <StatCard icon={Wallet} label="Wallet Balance" value={formatCurrency(245780)} delta={9.6} />
        <StatCard icon={Users} label="Active Merchants" value="98,765" delta={10.2} />
        <StatCard icon={ArrowLeftRight} label="Failed Transactions" value="156" delta={-2.1} />
      </section>

      <section className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        <ChartCard title="Revenue Overview" subtitle="This Month">
          <div className="h-40 flex items-center justify-center text-text-muted text-sm">
            [ chart goes here — Recharts wired up in dashboard phases ]
          </div>
        </ChartCard>
        <ChartCard title="Quick Actions">
          <div className="grid grid-cols-3 gap-3">
            <QuickActionCard icon={QrCode} label="QR Payment" onClick={() => {}} />
            <QuickActionCard icon={Smartphone} label="Recharge" onClick={() => {}} />
            <QuickActionCard icon={Receipt} label="Bill Pay" onClick={() => {}} />
          </div>
        </ChartCard>
      </section>

      <ChartCard title="Recent Transactions" action={<Button variant="ghost" size="sm">View all</Button>}>
        <TransactionTable columns={columns} data={sampleRows} />
      </ChartCard>

      <section className="flex flex-wrap items-center gap-3">
        <Button variant="primary" icon={Plus}>Add Merchant</Button>
        <Button variant="secondary">Secondary</Button>
        <Button variant="outline">Outline</Button>
        <Button variant="ghost">Ghost</Button>
        <Button variant="danger">Danger</Button>
        <Button variant="primary" loading>Loading</Button>
        <Button variant="primary" onClick={() => setModalOpen(true)}>Open modal</Button>
      </section>

      <section className="flex flex-wrap items-center gap-2">
        <Badge tone="success">Active</Badge>
        <Badge tone="warning">Pending KYC</Badge>
        <Badge tone="danger">Failed</Badge>
        <Badge tone="info">Processing</Badge>
        <Badge tone="neutral">Inactive</Badge>
      </section>

      <LoadingSpinner label="Fetching data…" />

      <Modal open={modalOpen} onClose={() => setModalOpen(false)} title="Add Merchant" size="md" footer={
        <div className="flex justify-end gap-2">
          <Button variant="outline" onClick={() => setModalOpen(false)}>Cancel</Button>
          <Button variant="primary" onClick={() => setModalOpen(false)}>Save</Button>
        </div>
      }>
        <p className="text-sm text-text-secondary">Real form fields land wherever this modal is actually used.</p>
      </Modal>
    </div>
  )
}

export default ComponentPreviewPage
