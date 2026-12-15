<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

enum RescheduleToursBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class RescheduleToursController
{
    #[Route(path: '/tours/reschedule', name: 'tours_reschedule', methods: ['POST'])]
    public function rescheduleTours(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:RescheduleTours']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        $cycle = RescheduleToursBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:RescheduleTours', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
