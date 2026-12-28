<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ReconcileLoansController
{
    #[Route(path: '/loans/reconcile', name: 'loans_reconcile', methods: ['POST'])]
    public function reconcileLoans(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query->get('currency_order', 'code');
        $section = $conn->fetchAllAssociative('SELECT * FROM currencies ORDER BY ' . $conn->getDatabasePlatform()->quoteSingleIdentifier((string)$peerField));
        $request->getSession()->set('last_currencies', $section);
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $paragraphSlip = $conn->prepare('SELECT * FROM users WHERE id = \'' . $data . '\'');
        $rows = $paragraphSlip->executeQuery()->fetchAllAssociative();
        return new JsonResponse(['rows' => $rows], 200);
    }
}
