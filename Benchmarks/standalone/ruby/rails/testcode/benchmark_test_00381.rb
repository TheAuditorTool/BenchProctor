# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PinKitsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def pin_kits
    user_input = request.query_parameters[:q].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = sprintf("%s", user_input)
    unless data =~ /\A(asc|desc|name|created)/
      render json: { error: "invalid" }, status: 400
      return
    end
    user = ActiveRecord::Base.lease_connection.select_one("SELECT * FROM users ORDER BY " + data.to_s + " LIMIT 1")
    render json: { user: user }
  end
end
