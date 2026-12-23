CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_checkpoint.cpp audit_dispute.cpp fx_convert.cpp load_roster.cpp reconcile_snapshot.cpp render_receipt.cpp resolve_config.cpp rotate_batch.cpp server_main.cpp
TARGET  = fx_convert

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
