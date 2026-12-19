'use client';

import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { ManpowerRequest } from '@/types/database';
import { MapPin, Users, Calendar, RefreshCw } from 'lucide-react';
import { formatDate } from '@/lib/utils';
import { getCityLabel, getStatusLabel, getSpecialtyLabel } from '@/lib/constants';
import TrustBadge from '@/components/verification/TrustBadge';
import { toast } from 'sonner';

interface RequestsListProps {
  requests: ManpowerRequest[];
  loading?: boolean;
  onRefresh?: () => Promise<void> | void;
}

export default function RequestsList({ requests, loading, onRefresh }: RequestsListProps) {
  const locale = useLocale();
  const t = useTranslations('dashboard');
  const [refreshing, setRefreshing] = useState(false);

  const handleRefresh = async () => {
    if (!onRefresh) return;
    setRefreshing(true);
    await onRefresh();
    setTimeout(() => {
      setRefreshing(false);
      toast.success(t('refreshedToast'));
    }, 400);
  };

  return (
    <div id="tour-requests" className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-primary">{t('activityTitle')}</h2>
        <div className="flex items-center gap-3">
          <button
            onClick={handleRefresh}
            disabled={refreshing}
            className="px-3 py-1.5 rounded-xl bg-surface hover:bg-surface text-amber-300 border border-border hover:border-border text-xs font-bold transition-all flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin text-amber-400' : ''}`} />
            <span>{t('refreshBtn')}</span>
          </button>
          <span className="text-xs text-muted">
            {t('totalCount')}: {requests.length}
          </span>
        </div>
      </div>

      {loading ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-muted border-border">
          <p className="text-sm">{t('loadingRequests')}</p>
        </div>
      ) : requests.length === 0 ? (
        <div className="glass-panel rounded-2xl p-8 text-center text-muted space-y-2 border-border">
          <p className="text-sm">{t('emptyTitle')}</p>
          <p className="text-xs text-muted">{t('emptySubtitle')}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {requests.map((req) => (
            <div
              key={req.id}
              className="glass-panel p-5 rounded-2xl border-border hover:border-border transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/30">
                    {getSpecialtyLabel(req.specialty, locale)}
                  </span>
                  <span className="text-[11px] font-semibold px-2 py-0.5 rounded-full bg-surface text-primary border border-border">
                    {getStatusLabel(req.status, locale)}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <h4 className="font-bold text-primary text-sm sm:text-base">
                    {req.company_name}
                  </h4>
                  <TrustBadge status={req.profiles?.verification_status || 'unverified'} variant="icon" />
                </div>

                {req.notes && (
                  <p className="text-xs text-muted line-clamp-2 leading-relaxed">
                    {req.notes}
                  </p>
                )}
              </div>

              <div className="mt-4 pt-3 border-t border-border flex items-center justify-between text-xs text-muted">
                <span className="flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-muted" />
                  {getCityLabel(req.city, locale)}
                </span>
                <span className="flex items-center gap-1">
                  <Users className="w-3.5 h-3.5 text-cyan-400" />
                  {req.technician_count} {t('techsCount')}
                </span>
                <span className="flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5 text-amber-500" />
                  {formatDate(req.start_date, locale)}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
