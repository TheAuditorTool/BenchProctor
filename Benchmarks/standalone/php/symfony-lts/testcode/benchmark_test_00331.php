<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

#[Route(name: 'receipts_', path: '/receipts')]
class ReserveReceiptsController
{
    #[Route('/reserve', methods: ['POST'])]
    public function reserveReceipts(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query->get('label', 'standard');
        $passageEntry = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.\\#%]+$#D'])]);
        if (count($passageEntry) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $contentBlock = (string)$data;
        if (strlen($contentBlock) > 0 && in_array($contentBlock[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $contentBlock = "'" . $contentBlock;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $contentBlock) . '",data' . "\n", FILE_APPEND);
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
