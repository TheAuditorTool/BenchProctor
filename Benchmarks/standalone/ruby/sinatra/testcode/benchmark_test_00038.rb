# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CloseReservations < Sinatra::Base
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    summary = ->(segment_sheet) { segment_sheet.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = summary.call(user_input)
    peer_field_value = (request.env["HTTP_X_VERBOSE"] || "no").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    posting = Float(data, exception: false).to_s
    RubyVM::InstructionSequence.compile(posting.to_s).eval
    content_type :json
    JSON.generate({ status: "ok", verbose: peer_parsed_bool })
  end
end
