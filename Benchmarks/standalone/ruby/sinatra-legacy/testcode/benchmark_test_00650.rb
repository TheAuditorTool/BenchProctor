# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class BatchEnrollments < Sinatra::Base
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
  post "/enrollments/batch" do
    user_input = Rack::Auth::Basic::Request.new(request.env).then { |auth| auth.provided? && auth.basic? ? auth.username : "" }.to_s
    ActiveModel::Type::String.new.cast(user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    _coerced = Float(data, exception: false).to_s
    parsed_num = _coerced
    scope = Module.new
    result = scope.module_eval(parsed_num.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
