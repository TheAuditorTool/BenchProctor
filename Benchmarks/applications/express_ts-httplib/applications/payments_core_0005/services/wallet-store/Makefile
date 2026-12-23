CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lsqlite3 -pthread
SOURCES = annotate_dispute.cpp app_db.cpp merge_window.cpp normalize_roster.cpp normalize_wallet.cpp prune_ledger.cpp server_main.cpp summarize_ledger.cpp validate_summary.cpp wallet_credit.cpp
TARGET  = wallet_credit

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
