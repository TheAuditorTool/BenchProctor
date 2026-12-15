# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class MergeWarranties < Sinatra::Base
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
  post "/warranties/merge" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = "%s" % user_input
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    $stderr.puts("action=" + parsed_num.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
