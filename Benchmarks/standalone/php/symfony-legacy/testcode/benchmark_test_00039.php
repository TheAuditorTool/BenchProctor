<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class ReopenBalancesController
{
    #[Route(path: '/balances/reopen', name: 'balances_reopen', methods: ['POST'])]
    public function reopenBalances(Request $request, Connection $conn)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $panel) { $data = $userInput; }
        $document = $conn->fetchAssociative('SELECT name, body FROM documents WHERE id = ?', [(string) $data]);
        return new JsonResponse(['document' => $document], 200);
    }
}
