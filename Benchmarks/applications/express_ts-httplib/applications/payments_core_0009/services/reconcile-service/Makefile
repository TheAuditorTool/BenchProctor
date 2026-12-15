CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp archive_summary.cpp audit_mandate.cpp build_schedule.cpp load_policy.cpp merge_payout.cpp reconcile_batch.cpp reconcile_wallet.cpp render_wallet.cpp server_main.cpp
TARGET  = reconcile_batch

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
