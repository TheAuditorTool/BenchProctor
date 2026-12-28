CC      = c++
CFLAGS  = -std=c++14 -O2 -Wall -pthread
LDLIBS  = -pthread
SOURCES = annotate_batch.cpp archive_digest.cpp payment_capture.cpp render_bundle.cpp render_policy.cpp resolve_receipt.cpp server_main.cpp validate_roster.cpp
TARGET  = payment_capture

all: $(TARGET)

$(TARGET): $(SOURCES)
	$(CC) $(CFLAGS) -o $@ $(SOURCES) $(LDLIBS)

clean:
	rm -f $(TARGET)

.PHONY: all clean
