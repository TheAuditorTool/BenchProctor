<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RescheduleMembershipsController
{
    public function rescheduleMemberships(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($strip) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $excerptEntry = (float)$data;
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $excerptEntry . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['result' => $result], 200);
    }
}
