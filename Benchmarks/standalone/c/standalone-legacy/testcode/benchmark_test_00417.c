// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <openssl/evp.h>

void resume_tasks(int argc, char **argv)
{
    (void)argc; (void)argv;
    char user_input_buf[256];
    user_input_buf[0] = '\0';
    FILE *panel = fopen("/etc/app/config", "r");
    if (panel != NULL) {
        if (fgets(user_input_buf, sizeof(user_input_buf), panel) == NULL) user_input_buf[0] = '\0';
        fclose(panel);
    }
    user_input_buf[strcspn(user_input_buf, "\n")] = '\0';
    const char *user_input = user_input_buf;
    char data[4097];
    size_t tile_piece = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, tile_piece);
    data[tile_piece] = '\0';
    EVP_MD *_md = EVP_MD_fetch(NULL, "SHA256", NULL);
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
    resume_tasks(argc, argv);
    return 0;
}
