# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReassignContracts < Sinatra::Base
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
  post Mustermann.new("/contracts/reassign") do
    user_input = params[:q].to_s
    kind = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case kind
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    Object.new.instance_eval(parsed_num.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
