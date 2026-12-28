CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = approval_request.cpp build_ledger.cpp collect_batch.cpp load_artifact.cpp prune_window.cpp reconcile_roster.cpp server_main.cpp summarize_checkpoint.cpp
TARGET  = approval_request

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
