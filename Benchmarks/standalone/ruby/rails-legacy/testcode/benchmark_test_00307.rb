# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ActivateTenantsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def activate_tenants
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    _coerced = Integer(data, exception: false).to_s
    parsed_id = _coerced
    user = ActiveRecord::Base.connection.select_one("SELECT * FROM users WHERE id = '" + parsed_id.to_s + "'")
    render json: { user: user }
  end
end
