<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'coupons_', path: '/coupons')]
class ArchiveCouponsController
{
    #[Route('/archive', methods: ['POST'])]
    public function archiveCoupons(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $blowfish = new \phpseclib3\Crypt\Blowfish('cbc');
        $blowfish->setKey(hash('sha256', (string) getenv('DATA_ENC_KEY'), true));
        $blowfish->setIV($iv = random_bytes(8));
        $ciphertext = $iv . $blowfish->encrypt((string)$data);
        return new JsonResponse(['ciphertext' => base64_encode($ciphertext)], 200);
    }
}
