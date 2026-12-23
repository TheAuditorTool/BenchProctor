<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route('/balances/reserve', methods: ['POST'])]
class ReserveBalancesController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReserveBalances']) ?: '';
        $element = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $element['value'];
        $noticeLeaf = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.%\\-]+$#D')]);
        if (count($noticeLeaf) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        file_put_contents('/var/log/app_action.log', 'action=' . (string)$data . "\n", FILE_APPEND);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReserveBalances', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
