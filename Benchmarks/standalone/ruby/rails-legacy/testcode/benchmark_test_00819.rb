# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class NotifyLeadsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def notify_leads
    user_input = params.require(:user).permit(:name)[:name].to_s
    data = "#{user_input}"
    unless data =~ /\A(asc|desc|name|created)/
      render json: { error: "invalid" }, status: 400
      return
    end
    updated = ActiveRecord::Base.connection.exec_update("UPDATE users SET locked = 1 WHERE name = '#{data}'")
    render json: { updated: updated }
  end
end
