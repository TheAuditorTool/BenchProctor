# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class HoldVendorsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_vendors
    user_input = (params[:variables] || {})[:input].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = request.query_parameters[:theme].to_s
    unless peer_field_value.empty?
      peer_checked_path = File.realpath(File.join("/var/app/data", peer_field_value)) rescue nil
      unless peer_checked_path && (peer_checked_path == "/var/app/data" || peer_checked_path.start_with?("/var/app/data/"))
        render json: { error: "forbidden" }, status: 403
        return
      end
      session[:last_theme] = peer_checked_path
    end
    unless data =~ /\A[a-zA-Z0-9 _.#~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    cell = File.read("/var/app/data/" + data)
    render json: { content: cell }
  end
end
