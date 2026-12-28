# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DuplicateListings < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    panel = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    $stderr.puts("action=" + panel.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
