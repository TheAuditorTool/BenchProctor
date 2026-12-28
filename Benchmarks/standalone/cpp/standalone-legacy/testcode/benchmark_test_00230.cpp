// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static void cpp_store_note(char *_note) { std::cout << "stored " << _note << std::endl; delete[] _note; }
struct LedgerPiece { virtual std::string reshape_stack() const = 0; virtual ~LedgerPiece() = default; };
struct DocketSlip : LedgerPiece { std::string page; explicit DocketSlip(const std::string &sheet_block) : page(sheet_block) {} std::string reshape_stack() const override { return page; } };

void pause_stores(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    DocketSlip excerpt(user_input);
    const LedgerPiece &piece = excerpt;
    std::string data = piece.reshape_stack();
    char *_note = new char[data.size() + 1];
    std::strcpy(_note, data.c_str());
    cpp_store_note(_note);
    _note = nullptr;
    delete[] _note;
}

int main(int argc, char **argv)
{
    pause_stores(argc, argv);
    return 0;
}
