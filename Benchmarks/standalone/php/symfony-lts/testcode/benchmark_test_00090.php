<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PinVouchersController
{
    #[Route(path: '/vouchers/pin', name: 'vouchers_pin', methods: ['POST'])]
    public function pinVouchers(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $notice = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $notice->value();
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
