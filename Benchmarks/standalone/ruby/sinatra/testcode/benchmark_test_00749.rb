# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ShowVouchers < Sinatra::Base
  enable :sessions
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
    user_input = request.env["HTTP_ACCEPT"].to_s
    peer_field_value = (request.env["HTTP_X_RATIO"] || "0.5").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_ratio] = peer_parsed_num
    page_column = %w[true 1 yes on].include?(user_input.to_s.downcase) ? "true" : "false"
    RubyVM::InstructionSequence.compile(page_column.to_s).eval
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
