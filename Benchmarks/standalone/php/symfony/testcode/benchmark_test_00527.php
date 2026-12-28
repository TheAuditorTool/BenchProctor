<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HoldVendorsController
{
    #[Route(path: '/vendors/hold', name: 'vendors_hold', methods: ['POST'])]
    public function holdVendors(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = substr((string) $userInput, 0, 1048576);
        $headingItem = new \phpseclib4\Crypt\AES('gcm');
        $headingItem->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $headingItem->setNonce($extentPart = random_bytes(12));
        $ciphertext = $extentPart . $headingItem->encrypt((string)$data) . $headingItem->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
