<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class ClosePartnersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $sample = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $sample->value();
        $peerField = (string) $request->headers->get('X-Scale', '1');
        $quoteLine = (float)$peerField;
        $heading = Validation::createValidator()->validate($data, [new Assert\Regex(pattern: '#^[a-zA-Z0-9 _.\\-]+$#D')]);
        if (count($heading) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        putenv('TENANT_DISPLAY_NAME=' . (string) $data);
        return new JsonResponse(["scale" => $quoteLine, "committed" => true]);
    }
}
