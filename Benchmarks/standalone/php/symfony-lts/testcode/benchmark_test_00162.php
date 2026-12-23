<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Exception\HttpException;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/tenants/notify', methods: ['POST'])]
class NotifyTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $field = (array) $request->getSession()->get('owned_records', []);
        $slotLeaf = trim((string) $data);
        if (!ctype_digit($slotLeaf) || !array_key_exists((int) $slotLeaf, array_values($field))) { return new JsonResponse(['error' => 'forbidden'], 403); }
        $phrase = (string) array_values($field)[(int) $slotLeaf];
        $documentId = (int)$phrase;
        $documentPath = '/var/app/documents/' . $documentId . '.pdf';
        if (!is_file($documentPath)) { return throw new HttpException(404, 'not found'); }
        return new \Symfony\Component\HttpFoundation\BinaryFileResponse($documentPath, 200, ['Content-Type' => 'application/pdf']);
    }
}
