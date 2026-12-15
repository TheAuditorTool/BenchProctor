# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class HoldInstallmentsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def hold_installments
    user_input = request.user_agent.to_s
    data = +""
    data << user_input.to_s
    document_id = data.to_i
    document = ActiveRecord::Base.connection.select_one(ActiveRecord::Base.sanitize_sql_array(["SELECT id FROM documents WHERE id = ? AND owner = ?", document_id, session[:user].to_s]))
    unless document
      render json: { error: "not found" }, status: 404
      return
    end
    document_path = "/var/app/documents/" + document_id.to_s + ".pdf"
    unless File.file?(document_path)
      render json: { error: "not found" }, status: 404
      return
    end
    send_file(document_path, type: "application/pdf")
  end
end
