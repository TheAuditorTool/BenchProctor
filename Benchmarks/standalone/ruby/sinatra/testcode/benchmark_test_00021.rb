# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "shellwords"

class HoldExpenses < Sinatra::Base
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
  post "/expenses/hold" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    memo = []
    user_input.to_s.split(',', -1).each { |content_stack| memo << content_stack.strip }
    data = memo.join(',')
    cell = Shellwords.escape(data)
    system("echo " + cell)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
