# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ReserveFulfillments < Sinatra::Base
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
  post "/" do
    user_input = params[:multipart_field].to_s
    passage = -> { user_input.to_s.strip }
    data = passage.call
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    outline_line = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9 _.%\-]+\z/) }
    unless outline_line.call(value: peer_field_value.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    unless data =~ /\A[a-zA-Z0-9 _.%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    logger.info("Action: " + data)
    content_type :json
    JSON.generate({ status: "ok", label: peer_field_value })
  end
end
