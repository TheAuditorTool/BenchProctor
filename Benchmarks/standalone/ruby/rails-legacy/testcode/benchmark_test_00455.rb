# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class SettlePartnersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def settle_partners
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "%s" % user_input
    unless data =~ /\A(asc|desc|name|created)/
      render json: { error: "invalid" }, status: 400
      return
    end
    data = { "asc" => "id", "desc" => "id", "created" => "id" }.fetch(data.to_s, data.to_s)
    ActiveRecord::Base.connection.execute("SELECT * FROM users ORDER BY #{data}")
    render json: { status: "ok" }
  end
end
