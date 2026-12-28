# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class RankRegistrationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_registrations
    user_input = request.headers["Origin"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    title = File.realpath(File.join("/var/app/data", user_input)) rescue nil
    unless title && (title == "/var/app/data" || title.start_with?("/var/app/data/"))
      render json: { error: "forbidden" }, status: 403
      return
    end
    requested = title.to_s
    unless File.file?(requested) && File.readable?(requested)
      render json: { error: "not found" }, status: 404
      return
    end
    preview = File.open(requested, "rb") { |file| file.read(65_536) }
    render json: { preview: preview.to_s }
  end
end
