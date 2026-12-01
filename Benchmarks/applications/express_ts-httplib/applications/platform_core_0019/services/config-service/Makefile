CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lhiredis -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp audit_receipt.cpp config_rollout.cpp httplib_impl.cpp normalize_ledger.cpp prune_manifest.cpp reconcile_roster.cpp render_quota.cpp resolve_roster.cpp rotate_window.cpp server_main.cpp
TARGET  = config_rollout

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
