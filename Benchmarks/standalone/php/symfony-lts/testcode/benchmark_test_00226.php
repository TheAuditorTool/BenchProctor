<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'packages_', path: '/packages')]
class SuspendPackagesController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendPackages(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $remark = new \phpseclib4\Crypt\AES('gcm');
        $remark->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $remark->setNonce($sectionEntry = random_bytes(12));
        $ciphertext = $sectionEntry . $remark->encrypt((string)$data) . $remark->getTag();
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
