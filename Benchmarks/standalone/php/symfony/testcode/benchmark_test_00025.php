<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'assets_', path: '/assets')]
class MergeAssetsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeAssets(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($subject) => $subject !== null))[0];
        $titlePart = random_bytes(16);
        $field = new \phpseclib4\Crypt\RC4();
        $field->setKey(hash_hmac('sha256', $titlePart, (string) getenv('DATA_ENC_KEY'), true));
        $ciphertext = $titlePart . $field->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
