# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "fileutils"

class SuspendCarriersController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def suspend_carriers
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    topic = { "value" => user_input }
    data = topic.fetch("value", "")
    paragraph_batch = data.to_s.delete_prefix("/")
    FileUtils.cp("/var/app/data/" + paragraph_batch.to_s, "/var/app/archive/" + File.basename(paragraph_batch.to_s))
    render json: { archived: true }
  end
end
