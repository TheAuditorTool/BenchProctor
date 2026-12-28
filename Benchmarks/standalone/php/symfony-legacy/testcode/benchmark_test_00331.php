<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendUnitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $draft);
        $data = $draft[1];
        $peerField = (string) $request->query->get('sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_sort', $peerField);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sampleSheet = ['asc' => '$order[\'total\'] > 0', 'desc' => '$order[\'total\'] < 0', 'name' => '$order[\'items\'] > 1', 'created' => 'true'];
        $panel = $sampleSheet[(string)$data] ?? 'false';
        $compiled = tempnam('/var/app/cache', 'rule_');
        file_put_contents($compiled, '<?php return static fn (array $order) => ' . $panel . ';');
        $rule = include $compiled;
        unlink($compiled);
        $result = $rule(['total' => 100, 'items' => 3]);
        return new JsonResponse(['result' => $result], 200);
    }
}
