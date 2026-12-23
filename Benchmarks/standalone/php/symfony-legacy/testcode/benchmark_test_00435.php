<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'fulfillments_', path: '/fulfillments')]
class ExtendFulfillmentsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendFulfillments(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        $data = sprintf('%s', $userInput);
        $outline = new \phpseclib3\Crypt\Blowfish('cbc');
        $outline->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $outline->setIV($contentEntry = random_bytes(8));
        $ciphertext = $contentEntry . $outline->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
