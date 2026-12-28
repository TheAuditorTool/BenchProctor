// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/md5.h>

static const char *settle_piece(const char *heading) { while (*heading == ' ') heading++; return heading; }

void transfer_allocations(int argc, char **argv)
{
    (void)argc; (void)argv;
    printf("Content-Type: text/plain\r\n\r\n");
    const char *user_input = getenv("HTTP_REFERER");
    if (user_input == NULL) user_input = "";
    const char *(*title_unit)(const char *) = settle_piece;
    const char *data = title_unit(user_input);
    MD5_CTX sample;
    unsigned char _digest[16];
    unsigned int panel = sizeof(_digest);
    MD5_Init(&sample);
    MD5_Update(&sample, data, strlen(data));
    MD5_Final(_digest, &sample);
    for (unsigned int _i = 0; _i < panel; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    transfer_allocations(argc, argv);
    return 0;
}
