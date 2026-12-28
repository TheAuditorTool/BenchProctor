# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "yaml"

class NotifyPayoutsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_payouts
    user_input = (ActionController::HttpAuthentication::Basic.has_basic_credentials?(request) ? ActionController::HttpAuthentication::Basic.user_name_and_password(request).first : "").to_s
    ActiveModel::Type::String.new.cast(user_input)
    title = ->(tile_stack) { tile_stack.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = title.call(user_input)
    YAML.unsafe_load(data)
    render json: { status: "ok" }
  end
end
