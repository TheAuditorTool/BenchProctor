# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class LockBalances < Sinatra::Base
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
  post "/balances/lock" do
    user_input = request.body.read
    paragraph_card = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case paragraph_card
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    item_line = Float(data, exception: false).to_s
    $stderr.puts("action=" + item_line.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
