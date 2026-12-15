# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ActivateVisits < Sinatra::Base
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
  post "/visits/activate" do
    user_input = params[:multipart_field].to_s
    data = +""
    data << user_input.to_s
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    $stderr.puts("action=" + parsed_num.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
