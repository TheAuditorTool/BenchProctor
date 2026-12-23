<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;

#[Route(name: 'discounts_', path: '/discounts')]
class SuspendDiscountsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendDiscounts(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = "{$userInput}";
        $peerField = (string) $request->query->get('folder', '');
        if ($peerField !== '') {
            $topic = $conn->fetchAssociative('SELECT id FROM folders WHERE id = ? AND owner = ?', [(int) $peerField, (string) $request->getSession()->get('user', '')]);
            if (!$topic) { return new JsonResponse(['error' => 'forbidden'], 403); }
            $request->getSession()->set('last_folder', (int) $peerField);
        }
        $reports = new \Redis();
        $reports->connect('cache', 6379);
        $report = json_decode((string) $reports->get('report:' . (int)$data), true);
        if (!is_array($report) || ($report['owner'] ?? null) !== (string) $request->getSession()->get('user', '')) { return throw new HttpException(404, 'not found'); }
        return new JsonResponse(['report' => $report['body'] ?? ''], 200);
    }
}
