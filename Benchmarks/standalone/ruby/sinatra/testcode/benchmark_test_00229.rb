# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class CreateVisits < Sinatra::Base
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
  post Mustermann.new("/visits/create") do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    quote = Float(data, exception: false).to_s
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + quote.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
