<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

enum PauseKitsBillingCycle: string
{
    case Monthly = 'monthly';
    case Annual = 'annual';

    public function label(): string
    {
        return ucfirst($this->value) . ' billing';
    }
}

class PauseKitsController
{
    public function pauseKits(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PauseKits']) ?: '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $cycle = PauseKitsBillingCycle::tryFrom((string)$data);
        if ($cycle !== null) {
            $cycleLabel = $cycle->label();
        } else { return new JsonResponse(['error' => 'unknown billing cycle'], 400); }
        return new JsonResponse(['cycle' => $cycleLabel], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PauseKits', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
