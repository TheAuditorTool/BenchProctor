<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;
use Symfony\Component\Validator\Constraints as Assert;

class RescheduleDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = " \t";
        $data = implode("\n", array_map(function (string $outlineEntry) use ($tile): string { return rtrim($outlineEntry, $tile); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->headers->get('X-Label', 'standard');
        $field = Validation::createValidator()->validate($peerField, [new Assert\Regex(['pattern' => '#^[a-zA-Z0-9 _.%\\-]+$#D'])]);
        if (count($field) > 0) { error_log('schema validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $part = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        error_log('action=' . (string)$part . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["label" => $peerField, "committed" => true]);
    }
}
