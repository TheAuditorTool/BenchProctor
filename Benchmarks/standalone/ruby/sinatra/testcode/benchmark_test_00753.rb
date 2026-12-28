# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class RateRosters < Sinatra::Base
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
  post Mustermann.new("/rosters/rate") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    draft = -> { user_input.to_s.strip }
    data = draft.call
    text_lot = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + text_lot.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
