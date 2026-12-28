<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'carts_', path: '/carts')]
class ExtendCartsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendCarts(Request $request)
    {
        $userInput = ($request->files->get('upload')?->getClientOriginalName() ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $strip = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $strip['value'];
        $chunkEntry = new \phpseclib3\Crypt\Blowfish('cbc');
        $chunkEntry->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $chunkEntry->setIV($fragment = random_bytes(8));
        $ciphertext = $fragment . $chunkEntry->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
