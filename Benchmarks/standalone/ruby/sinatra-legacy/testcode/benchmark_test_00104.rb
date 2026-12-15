# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class LockDevices < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "#{user_input}"
    page_number = (params[:page] || "1").to_s
    page_schema = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[0-9]{1,4}\z/) }
    unless page_schema.call(value: page_number.to_s).success?
      halt 400, JSON.generate({ error: "invalid page" })
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    content_type :json
    JSON.generate({ page: page_number.to_i, logged: true })
  end
end
