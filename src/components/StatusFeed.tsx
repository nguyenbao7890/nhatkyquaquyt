import React, { useEffect, useState } from 'react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, limit, onSnapshot } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';
import { handleFirestoreError } from '../lib/firebase-utils';
import { OperationType, type MoodStatus } from '../types';
import { formatDistanceToNow } from 'date-fns';
import { vi } from 'date-fns/locale';

export default function StatusFeed() {
  const [statuses, setStatuses] = useState<MoodStatus[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const q = query(
      collection(db, 'statuses'),
      orderBy('createdAt', 'desc'),
      limit(20)
    );

    const unsubscribe = onSnapshot(q, (snapshot) => {
      const docs = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      })) as MoodStatus[];
      setStatuses(docs);
      setLoading(false);
    }, (error) => {
      handleFirestoreError(error, OperationType.LIST, 'statuses');
    });

    return () => unsubscribe();
  }, []);

  if (loading) {
    return (
      <div className="mt-12 space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="glass-card p-6 h-32 animate-pulse bg-white/50" />
        ))}
      </div>
    );
  }

  return (
    <div className="mt-12">
      <div className="flex items-center justify-between mb-8">
        <h3 className="text-2xl font-display font-bold">Cộng đồng đang cảm thấy gì?</h3>
        <div className="h-px flex-1 mx-8 bg-brand-border/50" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="popLayout">
          {statuses.map((status, idx) => (
            <motion.div
              key={status.id}
              layout
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: idx * 0.05 }}
              className="glass-card p-6 flex flex-col justify-between hover:shadow-md transition-shadow"
            >
              <div className="flex gap-4 items-start mb-4">
                <div className="w-12 h-12 bg-white rounded-2xl flex items-center justify-center text-2xl shadow-sm border border-brand-border shrink-0">
                  {status.avatarEmoji}
                </div>
                <div>
                  <h4 className="font-bold text-brand-orange">{status.anonymousName}</h4>
                  <p className="text-xs text-brand-muted">
                    {status.createdAt ? formatDistanceToNow(status.createdAt.toDate(), { addSuffix: true, locale: vi }) : 'Vừa xong'}
                  </p>
                </div>
              </div>
              
              <p className="text-brand-text leading-relaxed italic">
                "{status.content}"
              </p>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {statuses.length === 0 && (
        <div className="text-center py-20 glass-card bg-brand-cream/20">
          <p className="text-brand-muted">Chưa có chia sẻ nào. Hãy là người đầu tiên chia sẻ cảm xúc của mình.</p>
        </div>
      )}
    </div>
  );
}
