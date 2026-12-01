CC      = c++
CFLAGS  = -std=c++20 -O2 -Wall -pthread
LDLIBS  = -lcurl -lhiredis -lsqlite3 -pthread
SOURCES = app_db.cpp build_approval.cpp build_profile.cpp compact_batch.cpp fetch_canary.cpp fetch_ledger.cpp httplib_impl.cpp load_ledger.cpp release_cut.cpp render_schedule.cpp server_main.cpp
TARGET  = release_cut

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
