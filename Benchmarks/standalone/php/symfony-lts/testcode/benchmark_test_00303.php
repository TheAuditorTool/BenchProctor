<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'leads_', path: '/leads')]
class PublishLeadsController
{
    #[Route('/publish', methods: ['POST'])]
    public function publishLeads(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $remark = new \phpseclib4\Crypt\AES('gcm');
        $remark->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $remark->setNonce($entryUnit = random_bytes(12));
        $ciphertext = $entryUnit . $remark->encrypt((string)$data) . $remark->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
