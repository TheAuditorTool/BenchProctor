# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "erb"

class CloseSubscriptionsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def close_subscriptions
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    sample = "/var/app/data/" + data.to_s
    unless File.file?(sample) && File.readable?(sample)
      render json: { error: "not found" }, status: 404
      return
    end
    row_column = File.open(sample, "rb") { |strip| strip.read(65_536) }
    render json: { preview: row_column.to_s }
  end
end
