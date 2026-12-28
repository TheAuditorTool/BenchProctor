// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void reserve_tours(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *heading = fopen("/etc/app/config", "r");
    if (heading != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), heading) == NULL) user_input_buf[0] = '\0';
        fclose(heading);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t part_panel = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, part_panel);
    data[part_panel] = '\0';
    EVP_MD *_md = EVP_MD_fetch(NULL, "MD5", NULL);
    unsigned char _digest[64];
    unsigned int sentence = 0;
    int _ok = _md != NULL && EVP_Digest(data, strlen(data), _digest, &sentence, _md, NULL) == 1;
    EVP_MD_free(_md);
    if (!_ok) return;
    for (unsigned int _i = 0; _i < sentence; ++_i) printf("%02x", _digest[_i]);
    putchar('\n');
}

int main(int argc, char **argv)
{
    reserve_tours(argc, argv);
    return 0;
}
