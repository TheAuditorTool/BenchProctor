CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lpq -lrabbitmq -lsqlite3 -pthread
SOURCES = app_db.cpp archive_batch.cpp build_checkpoint.cpp compact_flag.cpp config_rollout.cpp format_header.cpp format_policy.cpp httplib_impl.cpp reconcile_ledger.cpp rotate_window.cpp server_main.cpp
TARGET  = config_rollout

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
