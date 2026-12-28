# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PinSurveys < Sinatra::Base
  enable :logging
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
  post Mustermann.new("/surveys/pin") do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    unless user_input =~ /\A[a-zA-Z0-9 _.%\-]+/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    logger.info("Action: " + user_input)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
