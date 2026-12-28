<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class ListParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->headers->get('X-Verbose', 'no');
        $pieceTile = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $excerptRecord = (float)$data;
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $excerptRecord . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['verbose' => $pieceTile, 'result' => $result], 200);
    }
}
