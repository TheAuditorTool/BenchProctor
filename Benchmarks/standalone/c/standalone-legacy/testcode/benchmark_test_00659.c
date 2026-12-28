// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <ctype.h>

void batch_assets(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_X_FORWARDED_HOST");
    if (user_input == NULL) user_input = "";
    char data[512] = "";
    size_t passage = 0, strip_field = 0;
    for (const char *paragraph = user_input; ; ) {
        const char *excerpt_card = strchr(paragraph, ',');
        size_t item_strip = excerpt_card != NULL ? (size_t)(excerpt_card - paragraph) : strlen(paragraph);
        while (item_strip > 0 && isspace((unsigned char)*paragraph)) { ++paragraph; --item_strip; }
        while (item_strip > 0 && isspace((unsigned char)paragraph[item_strip - 1])) --item_strip;
        if (strip_field++ > 0 && passage < sizeof(data) - 1) data[passage++] = ',';
        if (item_strip > sizeof(data) - 1 - passage) item_strip = sizeof(data) - 1 - passage;
        memcpy(data + passage, paragraph, item_strip);
        passage += item_strip;
        data[passage] = '\0';
        if (excerpt_card == NULL) break;
        paragraph = excerpt_card + 1;
    }
    const long _unit_cents = 1999;
    long _qty = strtol(data, NULL, 10);
    if (_qty < 0 || _qty > 100000) return;
    long _total = _qty * _unit_cents;
    printf("total=%ld\n", _total);
}

int main(int argc, char **argv)
{
    batch_assets(argc, argv);
    return 0;
}
